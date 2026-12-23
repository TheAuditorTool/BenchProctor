<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/reviews/activate', methods: ['POST'])]
class ActivateReviewsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $field = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $field['value'];
        $peerField = (string) $request->query->get('order', 'asc');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        if (!preg_match('#^[a-zA-Z0-9 _.%~\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $data . "']/email)");
        return new JsonResponse(['order' => $peerField, 'email' => $email], 200);
    }
}
