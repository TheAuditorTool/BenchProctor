# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class DetailPayments < Sinatra::Base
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
  post "/payments/detail" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |auth| auth.provided? && auth.basic? ? auth.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    unless data =~ /\A[a-zA-Z0-9 _.#%\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    processed = data
    content_type :html
    erb "<p><%= comment %></p>", locals: { comment: processed }
  end
end
