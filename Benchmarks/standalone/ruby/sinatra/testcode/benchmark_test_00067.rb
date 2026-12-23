# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "fileutils"

class ReserveFulfillments < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post Mustermann.new("/fulfillments/reserve") do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    slot = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless slot && (slot == "/var/app/data" || slot.start_with?("/var/app/data/"))
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    FileUtils.cp(slot.to_s, "/var/app/archive/" + File.basename(slot.to_s))
    content_type :json
    JSON.generate({ archived: true })
  end
end
