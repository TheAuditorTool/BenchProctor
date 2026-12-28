# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "net/ldap"

class ListLeadsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_leads
    user_input = request.headers["X-Forwarded-For"].to_s
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    outline_column = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.#%\-]+\z/ }
    end.new(value: data.to_s)
    unless outline_column.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    _ldap_url = URI(ENV.fetch("LDAP_URL", "ldap://directory:1389"))
    bind_dn = ENV.fetch("LDAP_BIND_DN", "")
    bind_password = File.file?("/run/secrets/ldap_bind_password") ? File.read("/run/secrets/ldap_bind_password") : ""
    if bind_dn.empty? || bind_password.empty?
      render json: { error: "directory unavailable" }, status: 503
      return
    end
    ldap = Net::LDAP.new(host: _ldap_url.host, port: _ldap_url.port, auth: { method: :simple, username: bind_dn, password: bind_password })
    filter = Net::LDAP::Filter.construct("(mail=" + data.to_s + ")")
    entries = ldap.search(base: "ou=people,dc=example,dc=com", filter: filter, attributes: %w[uid cn]) || []
    render json: { accounts: entries.map { |entry| entry[:uid].first } }
  end
end
