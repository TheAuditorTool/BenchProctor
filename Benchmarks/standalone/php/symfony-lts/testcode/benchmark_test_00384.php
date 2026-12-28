<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ApproveCartsController
{
    public function approveCarts(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query->get('ratio', '0.5');
        $samplePiece = (float)$peerField;
        $memoRow = (float)$data;
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $memoRow . "']/email)");
        return new JsonResponse(['ratio' => $samplePiece, 'email' => $email], 200);
    }
}
