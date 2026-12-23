<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'portfolios_', path: '/portfolios')]
class ArchivePortfoliosController
{
    #[Route('/archive', methods: ['POST'])]
    public function archivePortfolios(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $page = '/var/app/data/' . $data;
        $noticeField = copy((string)$page, '/var/app/archive/' . basename((string)$page));
        return new JsonResponse(['archived' => $noticeField], 200);
    }
}
