# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "digest"

class RescheduleOrders < Sinatra::Base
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
  post "/orders/reschedule" do
    user_input = params[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = format("%<value>s", value: user_input)
    digest = Digest(:SHA256).hexdigest(data.to_s)
    content_type :json
    JSON.generate({ digest: digest })
  end
end
