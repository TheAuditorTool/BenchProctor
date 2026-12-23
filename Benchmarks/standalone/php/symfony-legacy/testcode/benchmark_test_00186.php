<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TrackPortfoliosController
{
    public function trackPortfolios(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $subject = (string) getenv('PAYLOAD_MAC_KEY');
        [$noticePage, $posting] = array_pad(explode('.', (string)$data, 2), 2, '');
        if ($subject === '' || !hash_equals(hash_hmac('sha256', $posting, $subject), $noticePage)) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($posting);
        return new JsonResponse(["committed" => true]);
    }
}
