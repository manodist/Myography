const { Client } = require('@notionhq/client');

const notion = new Client({
    auth: process.env.NOTION_API_KEY || '',
});

// Based on the user URL, this is likely a Page ID
const PARENT_PAGE_ID = '2fe986392b5280d5bd39e9e1ab5fc6c2';

async function archiveTest() {
    try {
        console.log('Archiving to Notion (as sub-page)...');
        const response = await notion.pages.create({
            parent: { page_id: PARENT_PAGE_ID },
            properties: {
                title: [
                    {
                        text: {
                            content: '[TEST] 안티그래비티 MCP 최적화 결과 보고',
                        },
                    },
                ],
            },
            children: [
                {
                    object: 'block',
                    type: 'heading_1',
                    heading_1: {
                        rich_text: [{ type: 'text', text: { content: '🚀 No-MCP 통합 테스트 완료' } }],
                    },
                },
                {
                    object: 'block',
                    type: 'callout',
                    callout: {
                        rich_text: [{ type: 'text', text: { content: '본 문서는 MCP 도구 없이 직접 API를 호출하여 생성된 안티그래비티의 첫 번째 전산 기록입니다.' } }],
                        icon: { emoji: '✅' },
                        color: 'blue_background'
                    },
                },
                {
                    object: 'block',
                    type: 'heading_2',
                    heading_2: {
                        rich_text: [{ type: 'text', text: { content: '📦 최종 구축 내역' } }],
                    },
                },
                {
                    object: 'block',
                    type: 'bulleted_list_item',
                    bulleted_list_item: {
                        rich_text: [{ type: 'text', text: { content: '전역 공유 서비스 세팅: c:\\Users\\manod\\antigravity\\shared-services\\' } }],
                    },
                },
                {
                    object: 'block',
                    type: 'bulleted_list_item',
                    bulleted_list_item: {
                        rich_text: [{ type: 'text', text: { content: 'CLI 워크플로우 가이드: c:\\Users\\manod\\antigravity\\shared-services\\SHARED_WORKFLOWS.md' } }],
                    },
                },
                {
                    object: 'block',
                    type: 'bulleted_list_item',
                    bulleted_list_item: {
                        rich_text: [{ type: 'text', text: { content: '보안 환경 설정: c:\\Users\\manod\\antigravity\\.env (Notion Token 저장)' } }],
                    },
                },
                {
                    object: 'block',
                    type: 'divider',
                    divider: {},
                },
                {
                    object: 'block',
                    type: 'paragraph',
                    paragraph: {
                        rich_text: [{ type: 'text', text: { content: '실장님! 이제 안티그래비티는 툴 제한 없이 무한하게 기록을 남길 수 있게 되었습니다! 🫡🐟🚀✨' } }],
                    },
                },
            ],
        });
        console.log('Success! Page created with ID:', response.id);
    } catch (error) {
        console.error('Error info:', JSON.stringify(error.body || error, null, 2));
    }
}

archiveTest();
