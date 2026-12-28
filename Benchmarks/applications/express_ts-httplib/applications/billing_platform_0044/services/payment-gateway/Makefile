CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp collect_bundle.cpp export_dunning.cpp normalize_invoice.cpp payment_capture.cpp prune_snapshot.cpp render_config.cpp server_main.cpp validate_checkpoint.cpp
TARGET  = payment_capture

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
