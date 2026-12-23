# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ResumeDonationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def resume_donations
    user_input = params.require(:user).permit(:name)[:name].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "%s" % user_input
    peer_field_value = (request.query_parameters[:sort] || "name").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_sort] = peer_field_value
    unless data =~ /\A[a-zA-Z0-9 _.#%\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    send_data("<div>" + data + "</div>", type: "text/html", disposition: "inline")
  end
end
