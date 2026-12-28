<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route(name: 'assets_', path: '/assets')]
class PauseAssetsController
{
    #[Route('/pause', methods: ['POST'])]
    public function pauseAssets(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $panel = " \t";
        $data = implode("\n", array_map(function (string $noticeLeaf) use ($panel): string { return rtrim($noticeLeaf, $panel); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Unit', 'metric');
        $memo = Validation::createValidator()->validate($peerField, [new Assert\Regex(pattern: '#^[a-zA-Z0-9 _.\\#%]+$#D')]);
        if (count($memo) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['unit' => $peerField, 'exported' => true], 200);
    }
}
