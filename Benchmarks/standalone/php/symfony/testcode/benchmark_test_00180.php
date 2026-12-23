<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'courses_', path: '/courses')]
class HoldCoursesController
{
    #[Route('/hold', methods: ['POST'])]
    public function holdCourses(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $column): string => strtoupper($column[0]), (string) $userInput);
        $tileLine = new \Redis();
        $tileLine->connect('cache', 6379);
        $remark = json_decode((string) $tileLine->get('report:' . (int)$data), true);
        if (!is_array($remark)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $remark['body'] ?? ''], 200);
    }
}
