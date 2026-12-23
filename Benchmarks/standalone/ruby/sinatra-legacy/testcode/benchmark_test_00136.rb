# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class UnlockCategories < Sinatra::Base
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
  post Mustermann.new("/categories/unlock") do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    part = -> { user_input.to_s.strip }
    data = part.call
    Rack::Utils.set_cookie_header!(response.headers, "session", { value: data, httponly: true, same_site: :strict })
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
