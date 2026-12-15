# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "net/http"

class LockAccountsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_accounts
    user_input = params.require(:user).permit(:name)[:name].to_s
    data = [user_input, nil].compact.first
    processed = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    delivery = Net::HTTP.post(URI(processed.to_s), { event: "export.ready" }.to_json, "Content-Type" => "application/json")
    render json: { delivered: delivery.code.to_i }
  end
end
