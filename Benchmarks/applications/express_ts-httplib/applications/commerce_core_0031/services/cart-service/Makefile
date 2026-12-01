CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp build_threshold.cpp cart_update.cpp format_snapshot.cpp httplib_impl.cpp normalize_window.cpp prune_roster.cpp publish_order.cpp publish_receipt.cpp rotate_profile.cpp server_main.cpp
TARGET  = cart_update

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
