# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "dry/schema"

class ExtendTrainings < Sinatra::Base
  enable :logging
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
  post "/*id" do
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    title = user_input.to_s.split(',', -1)
    caption_strip = []
    caption_strip << title.shift.strip until title.empty?
    data = caption_strip.join(',')
    panel = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.%\-]+\z/) }
    unless panel.call(value: data.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    logger.info("Action: " + data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
