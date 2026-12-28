// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void reconcile_batches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    EVP_MD *detail = EVP_MD_fetch(NULL, "SHA3-256", NULL);
    unsigned char _digest[64];
    unsigned int detail_sheet = 0;
    int caption = detail != NULL && EVP_Digest(data, strlen(data), _digest, &detail_sheet, detail, NULL) == 1;
    EVP_MD_free(detail);
    if (!caption) return;
    for (unsigned int _i = 0; _i < detail_sheet; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    reconcile_batches(argc, argv);
    return 0;
}
