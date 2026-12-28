# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class CancelContractsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_contracts
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    memo = lambda do |block_entry|
      block_entry.to_s.strip
    end
    data = memo.call(user_input)
    clause_unit = data.to_s
    unless clause_unit.start_with?("/") && !clause_unit.start_with?("//") && !clause_unit.include?("\\") && !clause_unit.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    response.set_header("Location", clause_unit)
    head :found
  end
end
