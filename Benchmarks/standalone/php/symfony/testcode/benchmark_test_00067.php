<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

class NotifyQuotesController
{
    #[Route(path: '/quotes/notify', name: 'quotes_notify', methods: ['POST'])]
    public function notifyQuotes(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $reports = new \Redis();
        $reports->connect('cache', 6379);
        $report = json_decode((string) $reports->get('report:' . (int)$data), true);
        if (!is_array($report)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $report['body'] ?? ''], 200);
    }
}
