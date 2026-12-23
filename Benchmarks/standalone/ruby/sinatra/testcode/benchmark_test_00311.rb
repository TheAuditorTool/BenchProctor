# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class CancelPayouts < Sinatra::Base
  enable :sessions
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
  post Mustermann.new("/payouts/cancel") do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    peer_field_value = (params[:template] || "index.html").to_s
    unless %w[config.json index.html readme.md].include?(peer_field_value.to_s)
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    peer_checked_path = "/var/app/data/" + peer_field_value
    session[:last_template] = File.file?(peer_checked_path)
    slot = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless slot && (slot == "/var/app/data" || slot.start_with?("/var/app/data/"))
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    File.write(slot, "data")
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
