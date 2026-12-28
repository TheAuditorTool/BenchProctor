<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class ReopenContactsController
{
    #[Route(path: '/contacts/reopen', name: 'contacts_reopen', methods: ['POST'])]
    public function reopenContacts(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = json_decode($userInput, true)['value'] ?? '';
        $strip = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($strip === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $sectionItem = (string) $data;
        $noticeItem = strrpos($sectionItem, '.');
        $tileBlock = $noticeItem ? substr($sectionItem, 0, $noticeItem) : '';
        $phrasePart = rtrim(strtr(base64_encode(hash_hmac('sha256', $tileBlock, $strip, true)), '+/', '-_'), '=');
        if ($tileBlock === '' || !hash_equals($phrasePart, rtrim(substr($sectionItem, $noticeItem + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($tileBlock);
        return new JsonResponse(["committed" => true]);
    }
}
