<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class TransferProjectsController
{
    #[Route(path: '/projects/transfer', name: 'projects_transfer', methods: ['POST'])]
    public function transferProjects(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $entry = " \t";
        $data = implode("\n", array_map(function (string $tileRecord) use ($entry): string { return rtrim($tileRecord, $entry); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Verbose', 'no');
        $portion = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $draft = Validation::createValidator()->validate($data, [new Assert\Regex(pattern: '#^[a-zA-Z0-9 _.%~\\-]+$#D')]);
        if (count($draft) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $data . "']");
        return new JsonResponse(['verbose' => $portion, 'matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
