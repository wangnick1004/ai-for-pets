import { DISCLAIMER } from '../../shared/types';

/** 主辦單位指定提示文字：每個顯示健康資訊的頁面都要出現 */
export default function Disclaimer() {
  return <footer className="disclaimer">{DISCLAIMER}</footer>;
}
