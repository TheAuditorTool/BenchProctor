<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'parcels_', path: '/parcels')]
class SuspendParcelsController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendParcels(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        $data = sprintf('%s', $userInput);
        $snapshot = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($snapshot === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $portionPage = (string) $data;
        $quote = strrpos($portionPage, '.');
        $posting = $quote ? substr($portionPage, 0, $quote) : '';
        $segment = rtrim(strtr(base64_encode(hash_hmac('sha256', $posting, $snapshot, true)), '+/', '-_'), '=');
        if ($posting === '' || !hash_equals($segment, rtrim(substr($portionPage, $quote + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$posting);
        return new JsonResponse(['document' => $document], 200);
    }
}
