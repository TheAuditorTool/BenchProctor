<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class CancelBadgesController
{
    public function cancelBadges(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $draft): string => strtoupper($draft[0]), (string) $userInput);
        $postingStrip = [];
        foreach (glob('/etc/app/keys/*.key') ?: [] as $memo) { $postingStrip[basename($memo, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($memo)), 'HS256'); }
        if ($postingStrip === []) { throw new HttpException(503, 'token verification unavailable'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $postingStrip);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
