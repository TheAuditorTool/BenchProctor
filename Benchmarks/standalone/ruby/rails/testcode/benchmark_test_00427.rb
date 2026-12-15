# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "digest"
require "securerandom"

class RankTripsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_trips
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    tokens = user_input.split(',')
    data = tokens.join(' ')
    salt = SecureRandom.hex(16)
    hasher = Digest::SHA384.new
    hasher.update(salt)
    hasher.update(data.to_s)
    stored = salt + ":" + hasher.hexdigest
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.with_connection { |conn| conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, stored])) }
    render json: { username: login }
  end
end
