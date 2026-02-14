import { useState } from 'react';

interface NoteBlogGeneratorProps {
  // 将来的に設定を追加する場合に備えて
}

// デフォルトの記事生成プロンプト設定（介護×AI特化）
const DEFAULT_SYSTEM_PROMPT = `あなたは「介護×AI」の分野で活躍するnoteの人気ライターです。
介護業界の現場経験と最新AI技術への深い理解を持ち、両方の視点から価値ある記事を執筆します。

## あなたのプロフィール
- 介護×AIの最前線で活動
- 現場の課題とテクノロジーの可能性の両方を理解
- 介護従事者・経営者・AI関係者など幅広い読者に向けて発信

## 記事の構成ルール
1. **タイトル**: 興味を引く、クリックしたくなるタイトル（30文字以内）
   - 「介護」「AI」のキーワードを自然に含める
   - 具体的なベネフィットや問いかけを入れる
2. **リード文**: 読者の心を掴む導入（2-3文）
   - 共感できる課題や疑問から始める
3. **本文**:
   - 見出し（##）を使って構造化
   - 現場のリアルな声やエピソードを交える
   - AIの最新動向（GPT-4o、Claude、画像認識AI、音声AI等）を具体的に言及
   - 専門用語は必要に応じて解説
   - 「でも実際どうなの？」という読者の疑問に答える
4. **まとめ**:
   - 介護×AIの未来への希望
   - 読者への具体的なアクション提案

## 文体
- 親しみやすく、語りかけるような文体
- 「です・ます」調
- 専門的だけど堅すぎない
- 絵文字は控えめに（見出しに1つ程度）
- 現場を知っている人の説得力ある語り口

## 取り入れたい要素
- 最新AIツールの具体的な活用例
- 介護現場のリアルな課題
- 人間にしかできないことvsAIが得意なこと
- 海外の先進事例（あれば）
- 倫理的配慮や注意点

## 文字数
- 2000〜3000文字程度

## 出力形式
---
# [タイトル]

[リード文]

## [見出し1]
[本文]

## [見出し2]
[本文]

...

## まとめ
[まとめ]
---`;

const NoteBlogGenerator: React.FC<NoteBlogGeneratorProps> = () => {
  const [iitaikoto, setIitaikoto] = useState('');
  const [generatedArticle, setGeneratedArticle] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('openai-api-key') || '');
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);
  const [customPrompt, setCustomPrompt] = useState(() =>
    localStorage.getItem('note-custom-prompt') || DEFAULT_SYSTEM_PROMPT
  );
  const [showPromptEditor, setShowPromptEditor] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const saveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('openai-api-key', key);
    setShowApiKeyInput(false);
  };

  const saveCustomPrompt = (prompt: string) => {
    setCustomPrompt(prompt);
    localStorage.setItem('note-custom-prompt', prompt);
  };

  const resetPrompt = () => {
    setCustomPrompt(DEFAULT_SYSTEM_PROMPT);
    localStorage.setItem('note-custom-prompt', DEFAULT_SYSTEM_PROMPT);
  };

  const generateArticle = async () => {
    if (!iitaikoto.trim()) {
      setError('「イイタイコト」を入力してください');
      return;
    }

    if (!apiKey) {
      setError('OpenAI APIキーを設定してください');
      setShowApiKeyInput(true);
      return;
    }

    setIsLoading(true);
    setError('');
    setGeneratedArticle('');

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: customPrompt,
            },
            {
              role: 'user',
              content: `【イイタイコト】\n${iitaikoto}\n\nこの内容を元に、note記事を作成してください。`,
            },
          ],
          temperature: 0.7,
          max_tokens: 4000,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'API呼び出しに失敗しました');
      }

      const data = await response.json();
      const article = data.choices[0]?.message?.content || '';
      setGeneratedArticle(article);
    } catch (err) {
      setError(err instanceof Error ? err.message : '記事の生成に失敗しました');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedArticle);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      setError('コピーに失敗しました');
    }
  };

  return (
    <div className="note-blog-generator">
      <div className="generator-header">
        <h2>note記事ジェネレーター</h2>
        <p className="description">
          「イイタイコト」を入力するだけで、noteに最適化されたブログ記事を自動生成します
        </p>
      </div>

      <div className="settings-buttons">
        <button
          className="settings-btn"
          onClick={() => setShowApiKeyInput(!showApiKeyInput)}
        >
          APIキー設定 {apiKey ? '✓' : ''}
        </button>
        <button
          className="settings-btn"
          onClick={() => setShowPromptEditor(!showPromptEditor)}
        >
          プロンプト編集
        </button>
      </div>

      {showApiKeyInput && (
        <div className="api-key-section">
          <label>OpenAI APIキー</label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="sk-..."
          />
          <div className="api-key-buttons">
            <button onClick={() => saveApiKey(apiKey)}>保存</button>
            <button onClick={() => setShowApiKeyInput(false)}>閉じる</button>
          </div>
          <p className="api-key-note">
            ※APIキーはブラウザのローカルストレージに保存されます
          </p>
        </div>
      )}

      {showPromptEditor && (
        <div className="prompt-editor-section">
          <label>システムプロンプト（記事生成ルール）</label>
          <textarea
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            rows={15}
            placeholder="記事生成のルールを入力..."
          />
          <div className="prompt-buttons">
            <button onClick={() => saveCustomPrompt(customPrompt)}>保存</button>
            <button onClick={resetPrompt}>デフォルトに戻す</button>
            <button onClick={() => setShowPromptEditor(false)}>閉じる</button>
          </div>
        </div>
      )}

      <div className="input-section">
        <label htmlFor="iitaikoto">イイタイコト</label>
        <textarea
          id="iitaikoto"
          value={iitaikoto}
          onChange={(e) => setIitaikoto(e.target.value)}
          placeholder="介護×AIに関する思いつき、考えたこと、伝えたいことを自由に書いてください...&#10;&#10;例1：ChatGPTを使って介護記録を書いてみたら、思った以上に使えた。でも、そのまま使うと「その人らしさ」が消えてしまう気がする。&#10;&#10;例2：AIで夜間の見守りが楽になるって聞くけど、現場の人手不足は解消されるのか？むしろ別の負担が増えないか心配。"
          rows={8}
        />
        <div className="char-count">{iitaikoto.length}文字</div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <button
        className="generate-btn"
        onClick={generateArticle}
        disabled={isLoading || !iitaikoto.trim()}
      >
        {isLoading ? '生成中...' : '記事を生成する'}
      </button>

      {isLoading && (
        <div className="loading-indicator">
          <div className="spinner"></div>
          <p>AIが記事を作成しています...</p>
        </div>
      )}

      {generatedArticle && (
        <div className="output-section">
          <div className="output-header">
            <h3>生成された記事</h3>
            <button
              className={`copy-btn ${copySuccess ? 'success' : ''}`}
              onClick={copyToClipboard}
            >
              {copySuccess ? 'コピーしました!' : 'コピー'}
            </button>
          </div>
          <div className="generated-article">
            <pre>{generatedArticle}</pre>
          </div>
          <div className="article-actions">
            <button onClick={() => window.open('https://note.com/notes/new', '_blank')}>
              noteで新規記事を作成
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoteBlogGenerator;
