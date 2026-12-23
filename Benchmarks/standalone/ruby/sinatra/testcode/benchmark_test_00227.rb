# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class PlanTimesheets < Sinatra::Base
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
  post "/timesheets/plan" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    phrase = []
    user_input.to_s.split(',', -1).each { |clause_row| phrase << clause_row.strip }
    data = phrase.join(',')
    system("echo " + data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
