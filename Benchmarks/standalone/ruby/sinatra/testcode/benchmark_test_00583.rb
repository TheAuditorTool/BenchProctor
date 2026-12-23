# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class UnlockFulfillments < Sinatra::Base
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
    unless %w[config.json index.html readme.md].include?(data.to_s)
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    field = "/var/app/data/" + data
    title_sheet = field.to_s
    unless File.file?(title_sheet) && File.readable?(title_sheet)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    outline = File.open(title_sheet, "rb") { |slot| slot.read(65_536) }
    content_type :json
    JSON.generate({ preview: outline.to_s })
  end
end
