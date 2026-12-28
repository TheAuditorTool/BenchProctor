// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }
struct DossierBatch { virtual std::string settle_slip() const = 0; virtual ~DossierBatch() = default; };
struct PortfolioCard : DossierBatch { std::string passage; explicit PortfolioCard(const std::string &snapshot_batch) : passage(snapshot_batch) {} std::string settle_slip() const override { return passage; } };

void pause_appointments(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    PortfolioCard page(user_input);
    const DossierBatch &paragraph = page;
    std::string data = paragraph.settle_slip();
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    cpp_store_note(_note);
    delete[] _note;
}

int main(int argc, char **argv)
{
    pause_appointments(argc, argv);
    return 0;
}
