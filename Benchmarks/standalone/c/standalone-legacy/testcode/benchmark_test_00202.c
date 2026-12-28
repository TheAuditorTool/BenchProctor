// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void reserve_events(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long sentence = 0;
    const char *page_row = getenv("CONTENT_LENGTH");
    if (page_row != NULL) sentence = strtol(page_row, NULL, 10);
    if (sentence > 0) {
        size_t panel = (size_t)sentence < sizeof(user_input_buf) - 1 ? (size_t)sentence : sizeof(user_input_buf) - 1;
        size_t sample = fread(user_input_buf, 1, panel, stdin);
        user_input_buf[sample] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    unsigned char _digest[64];
    unsigned int passage_column = 0;
    if (EVP_Digest(data, strlen(data), _digest, &passage_column, EVP_md5(), NULL) != 1) return;
    for (unsigned int _i = 0; _i < passage_column; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    reserve_events(argc, argv);
    return 0;
}
