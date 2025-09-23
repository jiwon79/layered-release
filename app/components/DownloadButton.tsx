'use client';

import { useState, useEffect } from 'react';

interface Release {
  tag_name: string;
  name: string;
  assets: Array<{
    name: string;
    browser_download_url: string;
    size: number;
  }>;
}

export default function DownloadButton() {
  const [release, setRelease] = useState<Release | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLatestRelease = async () => {
      try {
        const response = await fetch('https://api.github.com/repos/jiwon79/layered-release/releases/latest');

        if (!response.ok) {
          throw new Error('릴리즈를 찾을 수 없습니다');
        }

        const data = await response.json();
        console.log(data)
        setRelease(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다');
      } finally {
        setLoading(false);
      }
    };

    fetchLatestRelease();
  }, []);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center px-8 py-4 bg-slate-50 rounded-xl border border-slate-200 text-slate-500 text-[15px] font-medium">
        최신 릴리즈 확인 중...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center px-8 py-4 bg-red-50 rounded-xl border border-red-200 text-red-600 text-[15px] font-medium">
        {error}
      </div>
    );
  }

  // Filter for .dmg files only
  const dmgAssets = release?.assets?.filter(asset =>
    asset.name.toLowerCase().endsWith('.dmg')
  ) ?? [];

  if (!release || dmgAssets.length === 0) {
    return (
      <div className="flex items-center justify-center px-8 py-4 bg-slate-50 rounded-xl border border-slate-200 text-slate-500 text-[15px] font-medium">
        DMG 파일을 찾을 수 없습니다
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 max-w-md mx-auto">
      <div className="flex flex-col gap-4">
        {dmgAssets.map((asset, index) => (
          <a
            key={index}
            href={asset.browser_download_url}
            download
            className="flex items-center justify-between rounded-xl hover:bg-gray-100 border border-gray-200 px-2 py-1 transition-colors duration-150 no-underline cursor-pointer"
            title={`Download ${asset.name}`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 flex items-center justify-center">
                <IconApple />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-gray-900 text-base">
                  macOS
                </span>
                <span className="text-sm text-gray-500">
                  {formatFileSize(asset.size)}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="text-center">
        <a
          href="https://github.com/jiwon79/layered-release/releases"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-gray-700 no-underline text-sm font-medium transition-colors duration-150"
        >
          모든 릴리즈 보기 →
        </a>
      </div>
    </div>
  );
}

const IconApple = () => {
  return <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><title>Apple</title><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"></path></svg>
}