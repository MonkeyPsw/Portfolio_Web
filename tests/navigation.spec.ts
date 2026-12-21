import { expect, test } from '@playwright/test';

test('키보드 전체 탐색, 모달 입력 격리, 포커스 복원', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('button', { name: /ENTER PORTFOLIO/ })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/modes$/);
  await expect(page.locator('.mode-card').first()).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.mode-card').nth(1)).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/projects$/);
  const first = page.getByRole('button', { name: 'Dimension Traveler 상세 보기' });
  const cell = page.getByRole('button', { name: 'Cell Adventure 상세 보기' });
  await expect(first).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(cell).toBeFocused();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Cell Adventure' });
  await expect(dialog).toBeVisible();
  const close = dialog.getByRole('button', { name: '상세 닫기' });
  await expect(close).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowRight');
  await expect(cell).toHaveAttribute('aria-current', 'true');
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('link', { name: 'Retrospective' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(close).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(cell).toBeFocused();
  await expect(cell).toHaveAttribute('aria-current', 'true');
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/\/modes$/);
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/\/$/);
  expect(errors).toEqual([]);
});

test('마우스 필터·정렬과 닫기 후 URL·선택 복원', async ({ page }) => {
  await page.goto('/projects');
  await page.getByRole('group', { name: '프로젝트 분류' }).getByRole('button', { name: /^XR/ }).click();
  await page.getByLabel('프로젝트 정렬').selectOption('title');
  await expect(page.locator('[data-project-row]')).toHaveCount(1);
  const row = page.getByRole('button', { name: 'Cell Adventure 상세 보기' });
  await row.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: '상세 닫기' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page).toHaveURL(/filter=XR&sort=title/);
  await expect(row).toBeFocused();
  await expect(row).toHaveAttribute('aria-current', 'true');
  await expect(page.getByLabel('프로젝트 정렬')).toHaveValue('title');
});

test('브라우저 뒤로·앞으로와 새로고침', async ({ page }) => {
  await page.goto('/projects');
  const row = page.getByRole('button', { name: '2D Shooter 상세 보기' });
  await row.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(row).toBeFocused();
  await page.goForward();
  await expect(page.getByRole('dialog', { name: '2D Shooter' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('dialog').getByRole('heading', { name: '2D Shooter', exact: true })).toBeVisible();
  await page.getByRole('button', { name: '상세 닫기' }).click();
  await expect(page).toHaveURL(/\/projects$/);
});

test('직접 상세 URL과 실제 GitHub 링크, 없는 프로젝트 처리', async ({ page }) => {
  await page.goto('/projects/dimension-traveler');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Dimension Traveler', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'GitHub Repository' })).toHaveAttribute('href', 'https://github.com/MonkeyPsw/DimensionTraveler');
  await page.reload();
  await expect(page.getByText('리메이크 진행 중', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: '프로젝트 목록으로', exact: true }).click();
  await expect(page.locator('[data-project-row]')).toHaveCount(3);
  await page.goto('/projects/missing');
  await expect(page.getByRole('heading', { name: '이 공간은 아직 비어 있습니다.' })).toBeVisible();
});

test('Web 빈 상태와 Quick View 카드 전환', async ({ page }) => {
  await page.goto('/projects');
  await page.getByRole('group', { name: '프로젝트 분류' }).getByRole('button', { name: /^Web/ }).click();
  await expect(page.locator('[data-project-row]')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: '아직 연결된 Web 프로젝트가 없습니다.' })).toBeVisible();
  await page.getByRole('button', { name: '전체 프로젝트 보기' }).click();
  await page.getByRole('button', { name: 'Quick View 카드 보기' }).click();
  await expect(page).toHaveURL(/view=grid/);
  await expect(page.locator('.quick-cards [data-project-row]')).toHaveCount(3);
  await page.getByRole('button', { name: 'Dimension Traveler 상세 보기' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/view=grid/);
});

test('CAREER와 PROFILE 임시 화면 및 감소된 모션', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/career');
  await expect(page.getByRole('heading', { name: 'DN Soft' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/\/modes$/);
  await page.locator('.mode-card').nth(2).click();
  await expect(page).toHaveURL(/\/profile$/);
  await expect(page.getByText('공개 이력서 준비 중', { exact: true })).toBeVisible();
  const duration = await page.locator('.screen-enter').evaluate((element) => parseFloat(getComputedStyle(element).animationDuration));
  expect(duration).toBeLessThan(.01);
});

test('뷰포트에 맞는 레이아웃과 실제 렌더링 스크린샷', async ({ page }, testInfo) => {
  for (const [route, name] of [['/', 'title'], ['/modes', 'modes'], ['/projects', 'projects'], ['/profile', 'profile']] as const) {
    await page.goto(route);
    await expect(page.locator('main h1')).toBeVisible();
    await page.screenshot({ path: 'test-results/' + testInfo.project.name + '-' + name + '.png', fullPage: true, animations: 'disabled' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    expect(overflow, route + ' horizontal overflow').toBe(false);
  }
  await page.goto('/projects');
  await page.getByRole('button', { name: '2D Shooter 상세 보기' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.screenshot({ path: 'test-results/' + testInfo.project.name + '-detail.png', animations: 'disabled' });
  const box = await page.getByRole('dialog').boundingBox();
  expect(box!.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  expect(box!.height).toBeLessThanOrEqual(page.viewportSize()!.height);
});

test('상세를 닫을 때 목록 스크롤 위치 복원', async ({ page }) => {
  await page.goto('/projects');
  const row = page.getByRole('button', { name: '2D Shooter 상세 보기' });
  await row.scrollIntoViewIfNeeded();
  await row.focus();
  const scrollBefore = await page.evaluate(() => scrollY);
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('link', { name: 'Results', exact: true }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(row).toBeFocused();
  expect(Math.abs((await page.evaluate(() => scrollY)) - scrollBefore)).toBeLessThan(2);
});

test('Enter 키 반복으로 여러 화면이 연속 열리지 않음', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: /ENTER PORTFOLIO/ })).toBeFocused();
  await page.keyboard.down('Enter');
  await expect(page).toHaveURL(/\/modes$/);
  await expect(page.locator('.mode-card').first()).toBeFocused();
  await page.keyboard.down('Enter');
  await page.keyboard.up('Enter');
  await expect(page).toHaveURL(/\/modes$/);
});

test('터치 또는 마우스로 핵심 흐름 탐색', async ({ page }, testInfo) => {
  const activate = async (locator: ReturnType<typeof page.getByRole>) => {
    if (testInfo.project.name === 'mobile') await locator.tap();
    else await locator.click();
  };
  await page.goto('/');
  await activate(page.getByRole('button', { name: /ENTER PORTFOLIO/ }));
  await activate(page.locator('.mode-card').first());
  await activate(page.getByRole('button', { name: 'Cell Adventure 상세 보기' }));
  await expect(page.getByRole('dialog', { name: 'Cell Adventure' })).toBeVisible();
  await activate(page.getByRole('button', { name: '상세 닫기' }));
  await expect(page.getByRole('dialog')).toHaveCount(0);
});
