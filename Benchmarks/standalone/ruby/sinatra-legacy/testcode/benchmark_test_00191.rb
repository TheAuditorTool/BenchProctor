# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "open-uri"

class LockReturns < Sinatra::Base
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
  post Mustermann.new("/returns/lock") do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = JSON.parse(user_input)["value"] rescue ""
    URI.open(data, redirect: false).read
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
