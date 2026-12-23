# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "rexml/parsers/pullparser"

class PublishTasks < Sinatra::Base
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
  post "/tasks/publish" do
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    parser = REXML::Parsers::PullParser.new(data.to_s)
    values = []
    while parser.has_next?
      content = parser.pull
      values << content[1] if content.text?
    end
    content_type :json
    JSON.generate({ values: values })
  end
end
