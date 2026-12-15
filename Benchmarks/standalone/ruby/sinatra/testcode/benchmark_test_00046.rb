# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class RescheduleStores < Sinatra::Base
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
  post "/stores/reschedule" do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    tokens = user_input.split(',')
    data = tokens.join(' ')
    response.set_cookie(:session, { value: data, httponly: true, same_site: :strict })
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
