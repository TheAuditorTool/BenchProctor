<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class CancelCampaignsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->headers->get('X-Album', '');
        if ($peerField !== '') {
            $remarkItem = (array) $request->getSession()->get('owned_records', []);
            $memo = trim((string) $peerField);
            if (!ctype_digit($memo) || !array_key_exists((int) $memo, array_values($remarkItem))) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $notice = (string) array_values($remarkItem)[(int) $memo];
            $request->getSession()->set('last_album', $notice);
        }
        $detail = (int)$data;
        $partItem = '/var/app/documents/' . $detail . '.pdf';
        if (!is_file($partItem)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($partItem, 200, ['Content-Type' => 'application/pdf']);
    }
}
