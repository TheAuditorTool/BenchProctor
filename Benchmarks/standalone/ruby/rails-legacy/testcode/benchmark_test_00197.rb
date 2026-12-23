# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class TallyCartsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_carts
    user_input = request.headers["X-Forwarded-For"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = +""
    data << user_input.to_s
    unless data =~ /\A[a-zA-Z0-9 _.%~\-]+/
      render json: { error: "invalid" }, status: 400
      return
    end
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    accounts = directory.xpath("//user[@id='" + data + "']")
    render json: { found: accounts.length }
  end
end
