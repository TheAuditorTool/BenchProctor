# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TallyBudgetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_budgets
    user_input = (params[:variables] || {})[:input].to_s
    paragraph = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = paragraph["value"]
    hasher = Digest::SHA256.new
    hasher.update(data.to_s)
    digest = hasher.hexdigest
    render json: { digest: digest }
  end
end
