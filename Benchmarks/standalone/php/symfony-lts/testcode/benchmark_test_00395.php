<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ResumeSeasonsController
{
    #[Route(path: '/seasons/resume', name: 'seasons_resume', methods: ['POST'])]
    public function resumeSeasons(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $note = realpath('/var/app/data/' . $data);
        if ($note === false || strpos($note, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $detailField = (string)$note;
        if (!is_file($detailField) || !is_readable($detailField)) { return new JsonResponse(['error' => 'not found'], 404); }
        $passage = fopen($detailField, 'rb');
        $content = (string) stream_get_contents($passage, 65536);
        fclose($passage);
        return new JsonResponse(['content' => $content], 200);
    }
}
