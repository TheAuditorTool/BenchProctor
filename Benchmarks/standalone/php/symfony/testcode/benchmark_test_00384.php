<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route('/jobs/detail', methods: ['POST'])]
class DetailJobsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $summary = " \t";
        $data = implode("\n", array_map(function (string $postingItem) use ($summary): string { return rtrim($postingItem, $summary); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Unit', 'metric');
        $notice = Validation::createValidator()->validate($peerField, [new Assert\Regex(pattern: '#^[a-zA-Z0-9 _.\\#%]+$#D')]);
        if (count($notice) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['unit' => $peerField, 'exported' => true], 200);
    }
}
