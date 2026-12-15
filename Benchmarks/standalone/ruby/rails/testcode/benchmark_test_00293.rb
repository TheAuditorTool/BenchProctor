# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ResumeAgreementsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def resume_agreements
    user_input = cookies[:session_token].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = format("%<value>s", value: user_input)
    result = User.find_by(name: data)
    if !result.nil?
      value = result.name
      render json: { name: value }
    else
      render json: { error: "not found" }, status: 404
    end
  end
end
