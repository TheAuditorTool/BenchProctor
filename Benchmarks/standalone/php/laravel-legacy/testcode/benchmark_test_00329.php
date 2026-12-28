<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PublishEnrollmentsController
{
    public function publishEnrollments(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $remark = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $remark->payload;
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^https?://(api\\.corp\\.lan|cdn\\.shopcdn\\.io).*$#D', $origin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $subjectPage = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $draft = $subjectPage->post((string)$data, ['json' => ['event' => 'export.ready']]);
        return response()->json(['delivered' => $draft->getStatusCode()], 200);
    }
}
