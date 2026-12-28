CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lxml2 -pthread
SOURCES = annotate_report.cpp collect_ledger.cpp enrich_record.cpp export_wallet.cpp merge_threshold.cpp prune_index.cpp server_main.cpp wallet_credit.cpp
TARGET  = wallet_credit

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
