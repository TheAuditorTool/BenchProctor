CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = annotate_digest.cpp app_db.cpp case_open.cpp fetch_manifest.cpp load_threshold.cpp resolve_receipt.cpp server_main.cpp validate_screening.cpp verify_report.cpp
TARGET  = case_open

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
