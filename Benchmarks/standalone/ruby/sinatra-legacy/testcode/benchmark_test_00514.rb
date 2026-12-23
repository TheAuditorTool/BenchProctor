# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class UpdateContracts < Sinatra::Base
  enable :sessions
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
  post Mustermann.new("/contracts/update") do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |snapshot| snapshot.provided? && snapshot.basic? ? snapshot.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s[0, 1_048_576]
    peer_field_value = (params[:sort] || "name").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:last_sort] = peer_field_value
    slot_row = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    RubyVM::InstructionSequence.compile(slot_row.to_s).eval
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
