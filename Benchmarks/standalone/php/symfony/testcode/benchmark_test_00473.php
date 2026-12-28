<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class FinalizeMenusController
{
    public function finalizeMenus(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $draft = [];
        $draft[] = (string) $userInput;
        $data = implode('', $draft);
        $fragmentField = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($fragmentField === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $row = (string) $data;
        $clauseExtent = strrpos($row, '.');
        $draftBlock = $clauseExtent ? substr($row, 0, $clauseExtent) : '';
        $subjectTile = rtrim(strtr(base64_encode(hash_hmac('sha256', $draftBlock, $fragmentField, true)), '+/', '-_'), '=');
        if ($draftBlock === '' || !hash_equals($subjectTile, rtrim(substr($row, $clauseExtent + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$draftBlock);
        return new JsonResponse(['document' => $document], 200);
    }
}
