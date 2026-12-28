# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReassignPurchases < Sinatra::Base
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
  post Mustermann.new("/purchases/reassign") do
    user_input = params[:q].to_s
    phrase = { payload: user_input.to_s }
    data = phrase.fetch(:payload)
    File.rename("/var/app/uploads/incoming.tmp", "/var/app/data/" + data.to_s)
    content_type :json
    JSON.generate({ moved: true })
  end
end
