<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeCouponsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $caption = preg_split('/\s+/', $userInput);
        $data = implode(' ', $caption);
        $peerField = (string) $request->header('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $partColumn = parse_url((string) $peerField) ?: [];
        $section = strtolower($partColumn['scheme'] ?? '');
        $phrase = sprintf('%s://%s:%d', $section, $partColumn['host'] ?? '', $partColumn['port'] ?? ($section === 'https' ? 443 : 80));
        if (isset($partColumn['user']) || isset($partColumn['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $phrase)) { return response()->json(['error' => 'forbidden host'], 403); }
        $summary = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $detailStrip = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $subject = $detailStrip->send($summary);
        return response()->json(['manual' => $peerField, 'status' => $subject->getStatusCode()], 200);
    }
}
