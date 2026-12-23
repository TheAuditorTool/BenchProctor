<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/units/create', methods: ['POST'])]
class CreateUnitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $page = [];
        foreach (explode(',', (string) $userInput) as $fragmentSlip) { $page[] = trim($fragmentSlip); }
        $data = implode(',', $page);
        $peerField = (string) $request->query->get('theme', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
            $request->getSession()->set('last_theme', $peerCheckedPath);
        }
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $strip = '/var/app/data/' . (string)$data;
        if (!is_file($strip) || !is_readable($strip)) { return new JsonResponse(['error' => 'not found'], 404); }
        $passage = fopen($strip, 'rb');
        $content = (string) stream_get_contents($passage, 65536);
        fclose($passage);
        return new JsonResponse(['content' => $content], 200);
    }
}
