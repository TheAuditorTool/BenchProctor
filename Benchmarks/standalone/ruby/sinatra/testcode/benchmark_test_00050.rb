# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class RateDispatches < Sinatra::Base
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
  post "/" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    segment = "/var/app/data/" + data.to_s
    unless File.file?(segment) && File.readable?(segment)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    content_field = File.open(segment, "rb") { |item| item.read(65_536) }
    content_type :json
    JSON.generate({ preview: content_field.to_s })
  end
end
