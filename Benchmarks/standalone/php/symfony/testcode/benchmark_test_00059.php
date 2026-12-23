<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;

class ArchiveParcelsController
{
    public function archiveParcels(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $section = escapeshellarg((string)$data);
        $lookup = function () use ($section) {
            passthru('whois -- ' . (string)$section);
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
