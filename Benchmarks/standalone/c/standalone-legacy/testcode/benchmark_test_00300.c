// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void extend_timesheets(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    if (_opt_n <= sizeof(_opt_codes)) fwrite(_opt_codes, 1, _opt_n, stdout);
    putchar('\n');
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *sample = fopen("/tmp/data", "r");
    if (sample != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), sample) == NULL) user_input_buf[0] = '\0';
        fclose(sample);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    unsigned char heading_strip[512];
    int strip = EVP_DecodeBlock(heading_strip, (const unsigned char *)user_input, (int)strnlen(user_input, 680));
    char data[512];
    snprintf(data, sizeof(data), "%.*s", strip > 0 ? strip : 0, (const char *)heading_strip);
    char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = (size_t)strtoul(data, NULL, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    memcpy(_out, _buf, _span);
    printf("%.*s\n", (int)_span, _out);
}

int main(int argc, char **argv)
{
    extend_timesheets(argc, argv);
    return 0;
}
