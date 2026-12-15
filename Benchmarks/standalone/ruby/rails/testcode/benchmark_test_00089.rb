# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class AssignLoansController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_loans
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = sprintf("%s", user_input)
    _coerced = Integer(data, exception: false).to_s
    parsed_id = _coerced
    User.find_by_sql("SELECT * FROM users WHERE id = '" + parsed_id + "'")
    render json: { status: "ok" }
  end
end
