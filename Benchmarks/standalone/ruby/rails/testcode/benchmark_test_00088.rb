# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class MergeCustomersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def merge_customers
    user_input = request.headers["X-Forwarded-For"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    extent_slip = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case extent_slip
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = request.headers["X-Theme"].to_s
    unless peer_field_value.empty?
      peer_checked_path = File.realpath(File.join("/var/app/data", peer_field_value)) rescue nil
      unless peer_checked_path && (peer_checked_path == "/var/app/data" || peer_checked_path.start_with?("/var/app/data/"))
        render json: { error: "forbidden" }, status: 403
        return
      end
      session[:last_theme] = peer_checked_path
    end
    unless data =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    page = File.read("/var/app/data/" + data)
    render json: { content: page }
  end
end
