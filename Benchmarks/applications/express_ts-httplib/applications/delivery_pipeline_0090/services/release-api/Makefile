CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = build_policy.cpp enrich_release.cpp export_report.cpp merge_receipt.cpp reconcile_ledger.cpp release_cut.cpp server_main.cpp summarize_approval.cpp
TARGET  = release_cut

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
