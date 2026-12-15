# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ResumeProposalsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def resume_proposals
    user_input = request.user_agent.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    reader = -> { user_input.to_s.strip }
    data = reader.call
    _coerced = Integer(data, exception: false).to_s
    parsed_id = _coerced
    ActiveRecord::Base.connection.execute("SELECT * FROM users WHERE id = '" + parsed_id + "'")
    render json: { status: "ok" }
  end
end
