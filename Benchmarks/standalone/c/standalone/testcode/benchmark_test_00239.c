// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/md5.h>

void finalize_seasons(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    MD5_CTX paragraph;
    unsigned char _digest[16];
    unsigned int record_part = sizeof(_digest);
    MD5_Init(&paragraph);
    MD5_Update(&paragraph, data, strlen(data));
    MD5_Final(_digest, &paragraph);
    for (unsigned int _i = 0; _i < record_part; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
