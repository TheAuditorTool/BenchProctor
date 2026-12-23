CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp collect_snapshot.cpp load_window.cpp normalize_record.cpp order_lookup.cpp prune_threshold.cpp render_snapshot.cpp server_main.cpp verify_cart.cpp
TARGET  = order_lookup

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
