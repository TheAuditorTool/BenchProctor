<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class NotifyPeriodsController
{
    public function notifyPeriods(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $segment = [];
        foreach (explode(',', (string) $userInput) as $stripExtent) { $segment[] = trim($stripExtent); }
        $data = implode(',', $segment);
        $clause = (array) $request->getSession()->get('owned_records', []);
        $fragment = trim((string) $data);
        if (!ctype_digit($fragment) || !array_key_exists((int) $fragment, array_values($clause))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $passagePart = (string) array_values($clause)[(int) $fragment];
        $documentId = (int)$passagePart;
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($documentPath, 200, ['Content-Type' => 'application/pdf']);
    }
}
