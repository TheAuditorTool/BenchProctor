CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = annotate_summary.cpp app_db.cpp archive_ledger.cpp compact_profile.cpp export_threshold.cpp invoice_intake.cpp render_bundle.cpp rotate_index.cpp server_main.cpp
TARGET  = invoice_intake

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
