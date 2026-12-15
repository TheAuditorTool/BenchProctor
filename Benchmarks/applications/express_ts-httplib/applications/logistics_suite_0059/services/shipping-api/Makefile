CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lhiredis -lpq -lsqlite3 -pthread
SOURCES = app_db.cpp build_report.cpp build_waybill.cpp export_record.cpp normalize_bundle.cpp prune_manifest.cpp reconcile_summary.cpp server_main.cpp shipment_quote.cpp validate_summary.cpp
TARGET  = shipment_quote

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
